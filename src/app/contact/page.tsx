import ContactForm from '@/components/contact/ContactForm';

export const metadata = {
  title: 'Contact Us | Afghan Design & Digital Services',
  description: 'Get in touch with our team to discuss your digital project or business needs.',
};

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-dark-bg pt-24">
      <ContactForm />
    </div>
  );
}
