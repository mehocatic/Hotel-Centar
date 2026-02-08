import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { useLanguage } from "@/contexts/LanguageContext";

const Contact = () => {
  const { toast } = useToast();
  const { t } = useLanguage();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate form submission
    await new Promise((resolve) => setTimeout(resolve, 1500));

    toast({
      title: t.contactSuccessTitle,
      description: t.contactSuccessDesc,
    });

    setFormData({
      name: "",
      email: "",
      phone: "",
      message: "",
    });
    setIsSubmitting(false);
  };

  const handleChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  return (
    <section id="contact" className="py-24 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16 animate-fade-in-up">
            <div className="inline-block mb-4">
              <div className="h-px w-16 bg-gold-luxury mx-auto mb-4" />
              <p className="text-gold-luxury text-sm uppercase tracking-widest font-medium">
                {t.contactLabel}
              </p>
            </div>
            <h2 className="text-4xl lg:text-5xl font-heading font-bold text-navy-dark mb-6">
              {t.contactTitle}
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              {t.contactDescription}
            </p>
          </div>

          {/* Contact Form */}
          <form onSubmit={handleSubmit} className="space-y-8 animate-fade-in-up">
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label htmlFor="name" className="text-navy-dark font-medium">
                  {t.contactNameLabel}
                </Label>
                <Input
                  id="name"
                  required
                  value={formData.name}
                  onChange={(e) => handleChange("name", e.target.value)}
                  placeholder={t.contactNamePlaceholder}
                  className="border-gold-luxury/30 focus:border-gold-luxury"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="email" className="text-navy-dark font-medium">
                  {t.contactEmailLabel}
                </Label>
                <Input
                  id="email"
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => handleChange("email", e.target.value)}
                  placeholder={t.contactEmailPlaceholder}
                  className="border-gold-luxury/30 focus:border-gold-luxury"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="phone" className="text-navy-dark font-medium">
                {t.contactPhoneLabel}
              </Label>
              <Input
                id="phone"
                type="tel"
                required
                value={formData.phone}
                onChange={(e) => handleChange("phone", e.target.value)}
                placeholder="061 652 800"
                className="border-gold-luxury/30 focus:border-gold-luxury"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="message" className="text-navy-dark font-medium">
                {t.contactMessageLabel}
              </Label>
              <Textarea
                id="message"
                value={formData.message}
                onChange={(e) => handleChange("message", e.target.value)}
                placeholder={t.contactMessagePlaceholder}
                rows={5}
                className="border-gold-luxury/30 focus:border-gold-luxury resize-none"
              />
            </div>

            <div className="pt-6">
              <Button
                type="submit"
                disabled={isSubmitting}
                size="lg"
                className="w-full bg-gold-luxury hover:bg-gold-bright text-navy-dark font-semibold py-6 text-lg gold-glow transition-all duration-300 hover:scale-105"
              >
                {isSubmitting ? t.contactSubmitting : t.contactSubmit}
              </Button>
            </div>

            <p className="text-center text-sm text-muted-foreground">
              {t.contactPrivacy}
            </p>
          </form>

          {/* Additional Info */}
          <div className="mt-16 pt-16 border-t border-gold-luxury/20 text-center animate-fade-in-up">
            <p className="text-muted-foreground mb-4">
              {t.contactCallPrefer}
            </p>
            <a
              href="tel:+38761652800"
              className="inline-flex items-center gap-2 text-2xl font-heading font-semibold text-gold-luxury hover:text-gold-bright transition-colors"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
              061 652 800
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
