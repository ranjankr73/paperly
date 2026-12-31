import { SignupForm } from "@/components/signup-form";
import Image from "next/image";

export default function Page() {
  return (
    <div className="flex flex-col min-h-svh w-full items-center justify-center p-6 md:p-10">
      <Image
        src={"/logo-light.png"}
        alt="Logo Light Mode"
        width={150}
        height={150}
        loading="eager"
      />
      <div className="w-full max-w-sm">
        <SignupForm />
      </div>
    </div>
  );
}
