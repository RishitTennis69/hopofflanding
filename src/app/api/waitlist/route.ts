import { NextResponse } from "next/server";
import { createAdminClient } from "@/lib/supabase/admin";

type WaitlistBody = {
  name?: string;
  phone?: string;
  platform?: string;
  referral?: string;
};

function normalizePhone(phone: string) {
  return phone.replace(/\D/g, "");
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as WaitlistBody;
    const name = body.name?.trim();
    const phone = body.phone?.trim();
    const platform = body.platform?.trim().toLowerCase();
    const referral = body.referral?.trim();

    if (!name || name.length < 2) {
      return NextResponse.json({ error: "Please enter your full name." }, { status: 400 });
    }

    const digits = phone ? normalizePhone(phone) : "";
    if (digits.length < 10) {
      return NextResponse.json({ error: "Please enter a valid phone number." }, { status: 400 });
    }

    if (platform !== "ios" && platform !== "android") {
      return NextResponse.json({ error: "Please select iOS or Android." }, { status: 400 });
    }

    if (!referral) {
      return NextResponse.json(
        { error: "Please tell us how you heard about HopOff." },
        { status: 400 },
      );
    }

    const supabase = createAdminClient();

    const { error } = await supabase.from("waitlist").insert({
      name,
      phone,
      platform,
      referral_source: referral,
    });

    if (error) {
      if (error.code === "23505") {
        return NextResponse.json(
          { error: "This phone number is already on the waitlist." },
          { status: 409 },
        );
      }
      console.error("Supabase waitlist insert error:", error);
      return NextResponse.json({ error: "Could not save your signup. Try again." }, { status: 500 });
    }

    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("Waitlist API error:", err);
    return NextResponse.json(
      { error: "Server configuration error. Check Supabase env vars." },
      { status: 500 },
    );
  }
}
