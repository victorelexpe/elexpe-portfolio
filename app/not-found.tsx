import Link from "next/link";
import { PageHeader } from "@/components/PageHeader";

export default function NotFound() {
  return (
    <main>
      <PageHeader title="This page does not exist" intro="The address may have changed, or it was never here.">
        <p className="mt-8">
          <Link href="/" className="link-plain font-medium">
            Back home
          </Link>
        </p>
      </PageHeader>
    </main>
  );
}
