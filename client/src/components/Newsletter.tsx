import { useState } from "react";
import { useCreateSubscriber } from "@/hooks/use-subscribers";
import { Loader2, ArrowRight } from "lucide-react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { insertSubscriberSchema } from "@shared/schema";
import { z } from "zod";

type FormData = z.infer<typeof insertSubscriberSchema>;

export function Newsletter() {
  const { mutate, isPending } = useCreateSubscriber();
  const [success, setSuccess] = useState(false);

  const form = useForm<FormData>({
    resolver: zodResolver(insertSubscriberSchema),
    defaultValues: { email: "" },
  });

  const onSubmit = (data: FormData) => {
    mutate(data, {
      onSuccess: () => {
        setSuccess(true);
        form.reset();
      },
    });
  };

  return (
    <div className="py-24 border-t border-white/10 bg-secondary/20">
      <div className="container mx-auto px-4 text-center max-w-2xl">
        <h2 className="text-4xl md:text-5xl font-black mb-6 uppercase">
          Join the <span className="text-primary">Club</span>
        </h2>
        <p className="text-muted-foreground mb-10 text-lg font-mono">
          Get exclusive access to new flavors, secret recipes, and VIP events.
          No spam, just cocktails.
        </p>

        {success ? (
          <div className="p-6 border border-primary/50 bg-primary/10 rounded-none animate-in fade-in zoom-in duration-300">
            <h3 className="text-xl font-bold text-primary mb-2 uppercase">You're on the list!</h3>
            <p className="text-sm opacity-80">Keep an eye on your inbox for your welcome gift.</p>
          </div>
        ) : (
          <form onSubmit={form.handleSubmit(onSubmit)} className="relative max-w-md mx-auto">
            <input
              {...form.register("email")}
              placeholder="YOUR@EMAIL.COM"
              className="w-full bg-black border-2 border-white/20 py-4 px-6 text-white placeholder:text-white/30 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary font-mono uppercase transition-all"
              disabled={isPending}
            />
            <button
              type="submit"
              disabled={isPending}
              className="absolute right-2 top-2 bottom-2 px-4 bg-white text-black font-bold uppercase hover:bg-primary hover:text-white disabled:opacity-50 disabled:cursor-not-allowed transition-colors flex items-center justify-center gap-2"
            >
              {isPending ? <Loader2 className="w-4 h-4 animate-spin" /> : <ArrowRight className="w-5 h-5" />}
            </button>
            {form.formState.errors.email && (
              <p className="absolute -bottom-8 left-0 text-destructive text-sm font-mono mt-1">
                {form.formState.errors.email.message}
              </p>
            )}
          </form>
        )}
      </div>
    </div>
  );
}
