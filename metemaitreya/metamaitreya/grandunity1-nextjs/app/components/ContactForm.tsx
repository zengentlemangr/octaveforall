"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { trpc } from "../lib/trpc";
import { useState } from "react";
import { toast } from "sonner";

export default function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const submitMutation = trpc.contact.submit.useMutation({
    onSuccess: () => {
      toast.success("Message sent successfully!", {
        description: "We'll get back to you as soon as possible.",
      });
      // Reset form
      setName("");
      setEmail("");
      setMessage("");
    },
    onError: (error) => {
      toast.error("Failed to send message", {
        description: error.message || "Please try again later.",
      });
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!name.trim()) {
      toast.error("Please enter your name");
      return;
    }
    
    if (!email.trim()) {
      toast.error("Please enter your email");
      return;
    }
    
    if (!message.trim()) {
      toast.error("Please enter a message");
      return;
    }

    submitMutation.mutate({
      name: name.trim(),
      email: email.trim(),
      message: message.trim(),
    });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="grid md:grid-cols-2 gap-6">
        <div className="space-y-2">
          <Label htmlFor="name" className="text-foreground">
            Name *
          </Label>
          <Input
            id="name"
            type="text"
            placeholder="Your name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            disabled={submitMutation.isPending}
            className="bg-background text-foreground"
            required
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="email" className="text-foreground">
            Email *
          </Label>
          <Input
            id="email"
            type="email"
            placeholder="your@email.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            disabled={submitMutation.isPending}
            className="bg-background text-foreground"
            required
          />
        </div>
      </div>
      <div className="space-y-2">
        <Label htmlFor="message" className="text-foreground">
          Message *
        </Label>
        <Textarea
          id="message"
          placeholder="Tell us more..."
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          disabled={submitMutation.isPending}
          className="min-h-[150px] bg-background text-foreground"
          required
        />
      </div>
      <Button
        type="submit"
        size="lg"
        className="w-full md:w-auto"
        disabled={submitMutation.isPending}
      >
        {submitMutation.isPending ? "Sending..." : "Send Message"}
      </Button>
    </form>
  );
}
