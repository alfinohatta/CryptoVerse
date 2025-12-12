import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

export default function Contact() {
  return (
    <section id="contact" className="bg-secondary/50">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="inline-block rounded-lg bg-muted px-3 py-1 text-sm">Connect With Us</div>
          <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl">
            Let's Start a Conversation
          </h2>
          <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
            Your questions, feedback, and ideas are what drive us forward. Whether you're seeking support, exploring a partnership, or just want to learn more, our team is eager to connect with you. Reach out and let us know how we can help.
          </p>
        </div>
        <div className="mx-auto mt-12 max-w-xl">
          <form className="grid gap-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Input placeholder="Your Name" />
              <Input type="email" placeholder="Your Email" />
            </div>
            <Input placeholder="Subject" />
            <Textarea placeholder="Your Message" rows={5} />
            <Button type="submit">Send Message</Button>
          </form>
        </div>
      </div>
    </section>
  );
}
