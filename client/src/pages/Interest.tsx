import { Marquee } from "@/components/Marquee";
import { Link } from "wouter";
import { motion } from "framer-motion";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useMutation } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { useState } from "react";
import { CheckCircle2, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const SKU_OPTIONS = [
  { id: "single", label: "Single cans" },
  { id: "party", label: "Party pack" },
  { id: "mixed", label: "Mixed pack" },
  { id: "gifting", label: "Gifting pack" },
];

const CONCERN_OPTIONS = [
  { id: "taste", label: "Taste" },
  { id: "price", label: "Price" },
  { id: "sugar", label: "Sugar" },
  { id: "availability", label: "Availability" },
  { id: "ingredients", label: "Ingredients" },
  { id: "shelf-life", label: "Shelf life" },
];

const formSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Please enter a valid email"),
  phone: z.string().min(10, "Please enter a valid phone number"),
  skuInterest: z.array(z.string()).min(1, "Please select at least one option"),
  quantity: z.string().min(1, "Please select a quantity"),
  budgetRange: z.string().min(1, "Please select a budget range"),
  timeline: z.string().min(1, "Please select a timeline"),
  location: z.string().min(2, "Please enter your location"),
  requirements: z.string().optional(),
  concerns: z.array(z.string()).optional(),
});

type FormData = z.infer<typeof formSchema>;

export default function Interest() {
  const { toast } = useToast();
  const [submitted, setSubmitted] = useState(false);

  const form = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      skuInterest: [],
      quantity: "",
      budgetRange: "",
      timeline: "",
      location: "",
      requirements: "",
      concerns: [],
    },
  });

  const mutation = useMutation({
    mutationFn: async (data: FormData) => {
      const payload = {
        ...data,
        timestamp: new Date().toISOString(),
      };

      const response = await fetch(
        "https://clinkmocktails.app.n8n.cloud/webhook-test/Replit",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        },
      );

      if (!response.ok) {
        throw new Error("Failed to submit form");
      }

      return response.json().catch(() => ({}));
    },
    onSuccess: () => {
      setSubmitted(true);
      form.reset();
    },
    onError: (error) => {
      toast({
        title: "Something went wrong",
        description: error.message || "Please try again later.",
        variant: "destructive",
      });
    },
  });

  const onSubmit = (data: FormData) => {
    mutation.mutate(data);
  };

  if (submitted) {
    return (
      <div className="min-h-screen bg-background text-foreground overflow-x-hidden">
        <Marquee />
        <div className="min-h-[80vh] flex items-center justify-center px-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-center max-w-lg"
          >
            <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <CheckCircle2 className="w-10 h-10 text-green-600" />
            </div>
            <h1 className="text-3xl md:text-4xl font-black mb-4">
              Thanks for your interest!
            </h1>
            <p className="text-lg text-muted-foreground mb-8">
              We'll reach out soon with early access and updates.
            </p>
            <Link href="/">
              <Button size="lg" className="rounded-full px-8">
                Back to Home
              </Button>
            </Link>
          </motion.div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden">
      <Marquee />

      {/* Header with Hero Image */}
      <header className="relative py-20 md:py-28 overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="/images/hero-cafe-made.png"
            alt="CLINK Mocktails"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/60" />
        </div>

        <div className="container relative z-10 mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <span className="inline-block bg-white/20 backdrop-blur-md text-white font-semibold text-sm px-4 py-1.5 rounded-full mb-4 border border-white/30">
              Register Interest
            </span>
            <h1 className="text-4xl md:text-5xl font-black mb-4 text-white drop-shadow-lg">
              Join the <span className="text-yellow-300">CLINK</span> List
            </h1>
            <p className="text-white/90 max-w-lg mx-auto text-lg">
              Be the first to know when we launch. Fill out the form below and
              we'll keep you updated.
            </p>
          </motion.div>
        </div>
      </header>

      {/* Form Section */}
      <section className="py-12 pb-24 bg-gradient-to-b from-teal-50 to-white">
        <div className="container mx-auto px-4 max-w-2xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-white rounded-3xl p-8 md:p-10 shadow-lg border border-gray-100"
          >
            <Form {...form}>
              <form
                onSubmit={form.handleSubmit(onSubmit)}
                className="space-y-6"
              >
                {/* Basic Info */}
                <div className="space-y-4">
                  <h3 className="text-lg font-bold text-foreground">
                    Basic Information
                  </h3>

                  <FormField
                    control={form.control}
                    name="name"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Name *</FormLabel>
                        <FormControl>
                          <Input
                            data-testid="input-name"
                            placeholder="Your name"
                            {...field}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="email"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Email *</FormLabel>
                        <FormControl>
                          <Input
                            data-testid="input-email"
                            type="email"
                            placeholder="you@example.com"
                            {...field}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="phone"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Phone *</FormLabel>
                        <FormControl>
                          <Input
                            data-testid="input-phone"
                            type="tel"
                            placeholder="+91 98765 43210"
                            {...field}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>

                {/* Purchase Intent */}
                <div className="space-y-4 pt-4 border-t">
                  <h3 className="text-lg font-bold text-foreground">
                    Purchase Intent
                  </h3>

                  <FormField
                    control={form.control}
                    name="skuInterest"
                    render={() => (
                      <FormItem>
                        <FormLabel>
                          SKU Interest * (select all that apply)
                        </FormLabel>
                        <div className="grid grid-cols-2 gap-3 mt-2">
                          {SKU_OPTIONS.map((option) => (
                            <FormField
                              key={option.id}
                              control={form.control}
                              name="skuInterest"
                              render={({ field }) => (
                                <FormItem className="flex items-center space-x-3 space-y-0">
                                  <FormControl>
                                    <Checkbox
                                      data-testid={`checkbox-sku-${option.id}`}
                                      checked={field.value?.includes(option.id)}
                                      onCheckedChange={(checked) => {
                                        const newValue = checked
                                          ? [...field.value, option.id]
                                          : field.value?.filter(
                                              (v) => v !== option.id,
                                            );
                                        field.onChange(newValue);
                                      }}
                                    />
                                  </FormControl>
                                  <FormLabel className="font-normal cursor-pointer">
                                    {option.label}
                                  </FormLabel>
                                </FormItem>
                              )}
                            />
                          ))}
                        </div>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <FormField
                      control={form.control}
                      name="quantity"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Quantity *</FormLabel>
                          <Select
                            onValueChange={field.onChange}
                            defaultValue={field.value}
                          >
                            <FormControl>
                              <SelectTrigger data-testid="select-quantity">
                                <SelectValue placeholder="Select quantity" />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              <SelectItem value="1-2">1-2</SelectItem>
                              <SelectItem value="4-6">4-6</SelectItem>
                              <SelectItem value="8-12">8-12</SelectItem>
                              <SelectItem value="12+">12+</SelectItem>
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="budgetRange"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Budget Range *</FormLabel>
                          <Select
                            onValueChange={field.onChange}
                            defaultValue={field.value}
                          >
                            <FormControl>
                              <SelectTrigger data-testid="select-budget">
                                <SelectValue placeholder="Select budget" />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              <SelectItem value="80-100">
                                &#8377;80-100
                              </SelectItem>
                              <SelectItem value="100-120">
                                &#8377;100-120
                              </SelectItem>
                              <SelectItem value="120+">&#8377;120+</SelectItem>
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <FormField
                      control={form.control}
                      name="timeline"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Timeline *</FormLabel>
                          <Select
                            onValueChange={field.onChange}
                            defaultValue={field.value}
                          >
                            <FormControl>
                              <SelectTrigger data-testid="select-timeline">
                                <SelectValue placeholder="Select timeline" />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              <SelectItem value="immediately">
                                Immediately
                              </SelectItem>
                              <SelectItem value="1-week">
                                Within 1 week
                              </SelectItem>
                              <SelectItem value="1-month">
                                Within 1 month
                              </SelectItem>
                              <SelectItem value="exploring">
                                Just exploring
                              </SelectItem>
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="location"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Location *</FormLabel>
                          <FormControl>
                            <Input
                              data-testid="input-location"
                              placeholder="City, State"
                              {...field}
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>

                  <FormField
                    control={form.control}
                    name="requirements"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Key Requirements (optional)</FormLabel>
                        <FormControl>
                          <Textarea
                            data-testid="textarea-requirements"
                            placeholder="Any specific requirements or preferences..."
                            className="resize-none"
                            {...field}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="concerns"
                    render={() => (
                      <FormItem>
                        <FormLabel>Biggest Concerns (optional)</FormLabel>
                        <div className="grid grid-cols-2 md:grid-cols-3 gap-3 mt-2">
                          {CONCERN_OPTIONS.map((option) => (
                            <FormField
                              key={option.id}
                              control={form.control}
                              name="concerns"
                              render={({ field }) => (
                                <FormItem className="flex items-center space-x-3 space-y-0">
                                  <FormControl>
                                    <Checkbox
                                      data-testid={`checkbox-concern-${option.id}`}
                                      checked={field.value?.includes(option.id)}
                                      onCheckedChange={(checked) => {
                                        const newValue = checked
                                          ? [...(field.value || []), option.id]
                                          : field.value?.filter(
                                              (v) => v !== option.id,
                                            );
                                        field.onChange(newValue);
                                      }}
                                    />
                                  </FormControl>
                                  <FormLabel className="font-normal cursor-pointer">
                                    {option.label}
                                  </FormLabel>
                                </FormItem>
                              )}
                            />
                          ))}
                        </div>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>

                <Button
                  type="submit"
                  size="lg"
                  className="w-full rounded-full text-lg py-6"
                  disabled={mutation.isPending}
                  data-testid="button-submit-interest"
                >
                  {mutation.isPending ? (
                    <>
                      <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                      Submitting...
                    </>
                  ) : (
                    "Submit Interest"
                  )}
                </Button>
              </form>
            </Form>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 bg-foreground text-white">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="text-3xl font-black tracking-tight">CLINK</div>
            <nav className="flex gap-6">
              <Link
                href="/"
                className="text-white/80 hover:text-white transition-colors font-semibold text-sm"
              >
                Home
              </Link>
              <Link
                href="/offer"
                className="text-white/80 hover:text-white transition-colors font-semibold text-sm"
              >
                Our Offer
              </Link>
              <Link
                href="/interest"
                className="text-white/80 hover:text-white transition-colors font-semibold text-sm"
              >
                Register Interest
              </Link>
            </nav>
            <div className="text-sm text-white/60">
              &#169; {new Date().getFullYear()} Clink Mocktails. All rights
              reserved.
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
