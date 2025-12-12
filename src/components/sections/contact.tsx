import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

export default function Contact() {
  return (
    <section id="contact" className="bg-secondary/50">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="inline-block rounded-lg bg-muted px-3 py-1 text-sm">Get in Touch</div>
          <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl">
            We're Here to Help
          </h2>
          <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
            Whether you are a client with a question, a business exploring a partnership, or a developer with a technical query, our team is ready to assist. Please use the form below to reach the right department.
          </p>
        </div>
        <div className="mx-auto mt-12 max-w-xl">
          <form className="grid gap-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Input placeholder="Full Name" />
              <Input type="email" placeholder="Business Email" />
            </div>
            <Input placeholder="Subject" />
            <Textarea placeholder="How can we help you?" rows={5} />
            <Button type="submit">Submit Inquiry</Button>
          </form>
        </div>
      </div>
    </section>
  );
}
