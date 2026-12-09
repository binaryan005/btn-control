import { redirect } from "next/navigation";
import { ROUTES } from "@/shared";

export default function HomePage() { redirect(ROUTES.dashboard); }
