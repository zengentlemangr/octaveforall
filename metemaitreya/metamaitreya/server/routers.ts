import { COOKIE_NAME } from "@shared/const";
import { getSessionCookieOptions } from "./_core/cookies";
import { systemRouter } from "./_core/systemRouter";
import { publicProcedure, router } from "./_core/trpc";
import { z } from "zod";
import { createContactSubmission } from "./db";
import { sendContactNotification, sendConfirmationEmail } from "./email";

export const appRouter = router({
    // if you need to use socket.io, read and register route in server/_core/index.ts, all api should start with '/api/' so that the gateway can route correctly
  system: systemRouter,
  auth: router({
    me: publicProcedure.query(opts => opts.ctx.user),
    logout: publicProcedure.mutation(({ ctx }) => {
      const cookieOptions = getSessionCookieOptions(ctx.req);
      ctx.res.clearCookie(COOKIE_NAME, { ...cookieOptions, maxAge: -1 });
      return {
        success: true,
      } as const;
    }),
  }),

  contact: router({
    submit: publicProcedure
      .input(
        z.object({
          name: z.string().min(1, "Name is required").max(255),
          email: z.string().email("Invalid email address").max(320),
          message: z.string().min(1, "Message is required"),
        })
      )
      .mutation(async ({ input }) => {
        // Generate subject from name, email, and first chars of message
        const messagePreview = input.message.substring(0, 50).trim();
        const generatedSubject = `${input.name} (${input.email}): ${messagePreview}${input.message.length > 50 ? '...' : ''}`;

        // Save to database
        await createContactSubmission({
          name: input.name,
          email: input.email,
          subject: generatedSubject,
          message: input.message,
        });

        // Send email notification to business
        await sendContactNotification({
          name: input.name,
          email: input.email,
          message: input.message,
        });

        // Send confirmation email to visitor
        await sendConfirmationEmail({
          name: input.name,
          email: input.email,
        });

        return { success: true };
      }),
  }),
});

export type AppRouter = typeof appRouter;
