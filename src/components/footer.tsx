import Link from "next/link";
import GoBack from "@/components/go-back";
import BlurFade from "@/components/magicui/blur-fade";

const Footer: React.FC = () => {
  return (
    <footer className="mt-10 mx-auto mb-6 w-full max-w-2xl ">
      <BlurFade delay={0.09}>
        <div className="flex flex-col gap-8">
          <GoBack />
          <span className="text-sm text-muted-foreground/50">
            <Link
              href="https://creativecommons.org/licenses/by-nc-sa/4.0/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-inherit"
            >
              CC BY-NC-SA 4.0
            </Link>{" "}
            2024-PRESENT © Gopal Verma
          </span>
          <div className="flex-auto" />
        </div>
      </BlurFade>
    </footer>
  );
};

export default Footer;
