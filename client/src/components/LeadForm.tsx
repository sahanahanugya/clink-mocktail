import { useState } from "react";
import { useCreateSubscriber } from "@/hooks/use-subscribers";
import { Loader2, Send, CheckCircle, Mail, User, Phone } from "lucide-react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";

const leadFormSchema = z.object({
  name: z.string().min(2, "Name is required"),
  email: z.string().email("Please enter a valid email"),
  phone: z.string().optional(),
});

type FormData = z.infer<typeof leadFormSchema>;

export function LeadForm() {
  const { mutate, isPending } = useCreateSubscriber();
  const [success, setSuccess] = useState(false);

  const form = useForm<FormData>({
    resolver: zodResolver(leadFormSchema),
    defaultValues: { name: "", email: "", phone: "" },
  });

  const onSubmit = (data: FormData) => {
    mutate({ email: data.email }, {
      onSuccess: () => {
        setSuccess(true);
        form.reset();
      },
    });
  };

  return (
    <section className="py-20 bg-gradient-to-br from-primary/10 via-amber-50 to-cyan-50">
      <div className="container mx-auto px-4">
        <div className="max-w-2xl mx-auto">
          <div className="text-center mb-10">
            <span className="inline-block bg-primary/10 text-primary font-semibold text-sm px-4 py-1.5 rounded-full mb-4">
              Stay Connected
            </span>
            <h2 className="text-3xl md:text-4xl font-black mb-3">
              Get Early Access & Exclusive Offers
            </h2>
            <p className="text-muted-foreground">
              Be the first to know about new flavors, special discounts, and VIP events.
            </p>
          </div>

          {success ? (
            <div className="bg-green-50 border border-green-200 rounded-2xl p-8 text-center">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <CheckCircle className="w-8 h-8 text-green-600" />
              </div>
              <h3 className="text-xl font-bold text-green-800 mb-2">You're on the list!</h3>
              <p className="text-green-700">Check your inbox for a special welcome offer.</p>
            </div>
          ) : (
            <form onSubmit={form.handleSubmit(onSubmit)} className="bg-white rounded-3xl shadow-xl p-8 border border-white/50">
              <div className="space-y-5">
                {/* Name Field */}
                <div>
                  <label className="block text-sm font-semibold text-foreground mb-2">
                    Your Name
                  </label>
                  <div className="relative">
                    <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                    <input
                      {...form.register("name")}
                      data-testid="input-name"
                      placeholder="John Doe"
                      className="w-full bg-muted/30 border border-border rounded-xl py-3.5 pl-12 pr-4 text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all"
                      disabled={isPending}
                    />
                  </div>
                  {form.formState.errors.name && (
                    <p className="text-destructive text-sm mt-1">{form.formState.errors.name.message}</p>
                  )}
                </div>

                {/* Email Field */}
                <div>
                  <label className="block text-sm font-semibold text-foreground mb-2">
                    Email Address
                  </label>
                  <div className="relative">
                    <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                    <input
                      {...form.register("email")}
                      data-testid="input-email"
                      type="email"
                      placeholder="you@example.com"
                      className="w-full bg-muted/30 border border-border rounded-xl py-3.5 pl-12 pr-4 text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all"
                      disabled={isPending}
                    />
                  </div>
                  {form.formState.errors.email && (
                    <p className="text-destructive text-sm mt-1">{form.formState.errors.email.message}</p>
                  )}
                </div>

                {/* Phone Field (Optional) */}
                <div>
                  <label className="block text-sm font-semibold text-foreground mb-2">
                    Phone Number <span className="text-muted-foreground font-normal">(Optional)</span>
                  </label>
                  <div className="relative">
                    <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                    <input
                      {...form.register("phone")}
                      data-testid="input-phone"
                      type="tel"
                      placeholder="+91 98765 43210"
                      className="w-full bg-muted/30 border border-border rounded-xl py-3.5 pl-12 pr-4 text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all"
                      disabled={isPending}
                    />
                  </div>
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  data-testid="button-submit-lead"
                  disabled={isPending}
                  className="w-full py-4 bg-primary text-white font-bold text-lg rounded-xl hover:bg-primary/90 disabled:opacity-50 disabled:cursor-not-allowed transition-all flex items-center justify-center gap-2 shadow-lg hover:shadow-xl"
                >
                  {isPending ? (
                    <Loader2 className="w-5 h-5 animate-spin" />
                  ) : (
                    <>
                      <Send className="w-5 h-5" />
                      Get Early Access
                    </>
                  )}
                </button>
              </div>

              <p className="text-center text-xs text-muted-foreground mt-4">
                By signing up, you agree to receive marketing emails. Unsubscribe anytime.
              </p>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
