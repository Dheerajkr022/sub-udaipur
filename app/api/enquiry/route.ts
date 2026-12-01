import { NextResponse } from "next/server";
import { enquiryFormSchema, generalEnquirySchema } from "@/lib/validations/enquiry";
import { createClient } from "@/lib/supabase/server";
import nodemailer from "nodemailer";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const isStayEnquiry = "checkInDate" in body;

    const supabase = await createClient();
    const smtpHost = process.env.SMTP_HOST || "smtp.hostinger.com";
    const smtpPort = Number(process.env.SMTP_PORT) || 465;
    const smtpUser = process.env.SMTP_USER || process.env.SMTP_EMAIL || "";
    const smtpPass = process.env.SMTP_PASSWORD || "";
    const toEmail = process.env.RESERVATION_EMAIL || process.env.SMTP_EMAIL || "info@udaipurgateway.com";

    if (isStayEnquiry) {
      const validatedData = enquiryFormSchema.parse(body);

      const dbPayload = {
        full_name: validatedData.fullName,
        mobile: validatedData.mobile,
        email: validatedData.email || null,
        preferred_travel_date: validatedData.checkInDate,
        guests: validatedData.adults + validatedData.children,
        accommodation_preference: validatedData.accommodationPreference || null,
        requirement: validatedData.requirement
          ? `Rooms: ${validatedData.rooms}, Adults: ${validatedData.adults}, Children: ${validatedData.children}\nCheck-out Date: ${validatedData.checkOutDate}\n\n${validatedData.requirement}`
          : `Rooms: ${validatedData.rooms}, Adults: ${validatedData.adults}, Children: ${validatedData.children}\nCheck-out Date: ${validatedData.checkOutDate}`,
        source_page: validatedData.sourcePage,
        status: "new",
      };

      const { error } = await supabase.from("enquiries").insert([dbPayload]);
      if (error) {
        console.error("Supabase insert error:", error);
      }

      try {
        if (smtpUser && smtpPass) {
          const transporter = nodemailer.createTransport({
            host: smtpHost,
            port: smtpPort,
            secure: smtpPort === 465,
            auth: { user: smtpUser, pass: smtpPass },
          });

          await transporter.sendMail({
            from: `"Udaipur Gateway" <${smtpUser}>`,
            to: toEmail,
            replyTo: validatedData.email || smtpUser,
            subject: `Udaipur Gateway - Stay Enquiry for ${validatedData.accommodationPreference || "The Ananta Udaipur"} from ${validatedData.fullName}`,
            html: `
              <div style="font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; max-width: 600px; margin: 0 auto; border: 1px solid #e2e8f0; border-radius: 8px; overflow: hidden;">
                <div style="background-color: #0d2e24; color: #ffffff; padding: 20px; text-align: center;">
                  <h2 style="margin: 0;">New Stay Enquiry Received</h2>
                  <p style="margin: 5px 0 0 0; font-size: 14px; opacity: 0.9;">Udaipur Gateway • The Ananta Udaipur</p>
                </div>
                <div style="padding: 24px; background-color: #fafafa;">
                  <table style="width: 100%; border-collapse: collapse; font-size: 15px;">
                    <tr><td style="padding: 10px 0; border-bottom: 1px solid #e2e8f0; font-weight: 600;">Guest Name</td><td style="padding: 10px 0; border-bottom: 1px solid #e2e8f0;">${validatedData.fullName}</td></tr>
                    <tr><td style="padding: 10px 0; border-bottom: 1px solid #e2e8f0; font-weight: 600;">Mobile Number</td><td style="padding: 10px 0; border-bottom: 1px solid #e2e8f0;">${validatedData.mobile}</td></tr>
                    <tr><td style="padding: 10px 0; border-bottom: 1px solid #e2e8f0; font-weight: 600;">Email</td><td style="padding: 10px 0; border-bottom: 1px solid #e2e8f0;">${validatedData.email}</td></tr>
                    <tr><td style="padding: 10px 0; border-bottom: 1px solid #e2e8f0; font-weight: 600;">Check-in</td><td style="padding: 10px 0; border-bottom: 1px solid #e2e8f0;">${validatedData.checkInDate}</td></tr>
                    <tr><td style="padding: 10px 0; border-bottom: 1px solid #e2e8f0; font-weight: 600;">Check-out</td><td style="padding: 10px 0; border-bottom: 1px solid #e2e8f0;">${validatedData.checkOutDate}</td></tr>
                    <tr><td style="padding: 10px 0; border-bottom: 1px solid #e2e8f0; font-weight: 600;">Room Preference</td><td style="padding: 10px 0; border-bottom: 1px solid #e2e8f0;">${validatedData.accommodationPreference}</td></tr>
                    <tr><td style="padding: 10px 0; border-bottom: 1px solid #e2e8f0; font-weight: 600;">Occupancy</td><td style="padding: 10px 0; border-bottom: 1px solid #e2e8f0;">${validatedData.rooms} Rooms, ${validatedData.adults} Adults, ${validatedData.children} Children</td></tr>
                  </table>
                  ${validatedData.requirement ? `<div style="margin-top: 16px; padding: 12px; background: #fff; border: 1px solid #e2e8f0;"><p style="margin: 0;">${validatedData.requirement}</p></div>` : ""}
                </div>
              </div>
            `,
          });
        }
      } catch (mailError) {
        console.error("Nodemailer sending error:", mailError);
      }

      return NextResponse.json({
        success: true,
        message: "Thank you. Your stay details request has been received by Udaipur Gateway.",
      });
    } else {
      const validatedData = generalEnquirySchema.parse(body);

      const dbPayload = {
        full_name: validatedData.fullName,
        email: validatedData.email,
        mobile: validatedData.phone || null,
        accommodation_preference: validatedData.questionTopic,
        requirement: `[Topic: ${validatedData.questionTopic}]\n\n${validatedData.message}`,
        source_page: validatedData.sourcePage,
        status: "new",
      };

      const { error } = await supabase.from("enquiries").insert([dbPayload]);
      if (error) {
        console.error("Supabase insert error:", error);
      }

      try {
        if (smtpUser && smtpPass) {
          const transporter = nodemailer.createTransport({
            host: smtpHost,
            port: smtpPort,
            secure: smtpPort === 465,
            auth: { user: smtpUser, pass: smtpPass },
          });

          await transporter.sendMail({
            from: `"Udaipur Gateway" <${smtpUser}>`,
            to: toEmail,
            replyTo: validatedData.email,
            subject: `Udaipur Gateway - General Information Enquiry [${validatedData.questionTopic}] from ${validatedData.fullName}`,
            html: `
              <div style="font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; max-width: 600px; margin: 0 auto; border: 1px solid #e2e8f0; border-radius: 8px; overflow: hidden;">
                <div style="background-color: #0d2e24; color: #ffffff; padding: 20px; text-align: center;">
                  <h2 style="margin: 0;">New General Information Enquiry</h2>
                  <p style="margin: 5px 0 0 0; font-size: 14px; opacity: 0.9;">Udaipur Gateway • The Ananta Udaipur Information Page</p>
                </div>
                <div style="padding: 24px; background-color: #fafafa;">
                  <table style="width: 100%; border-collapse: collapse; font-size: 15px;">
                    <tr><td style="padding: 10px 0; border-bottom: 1px solid #e2e8f0; font-weight: 600;">Name</td><td style="padding: 10px 0; border-bottom: 1px solid #e2e8f0;">${validatedData.fullName}</td></tr>
                    <tr><td style="padding: 10px 0; border-bottom: 1px solid #e2e8f0; font-weight: 600;">Email</td><td style="padding: 10px 0; border-bottom: 1px solid #e2e8f0;">${validatedData.email}</td></tr>
                    <tr><td style="padding: 10px 0; border-bottom: 1px solid #e2e8f0; font-weight: 600;">Phone</td><td style="padding: 10px 0; border-bottom: 1px solid #e2e8f0;">${validatedData.phone || "Not provided"}</td></tr>
                    <tr><td style="padding: 10px 0; border-bottom: 1px solid #e2e8f0; font-weight: 600;">Topic</td><td style="padding: 10px 0; border-bottom: 1px solid #e2e8f0;">${validatedData.questionTopic}</td></tr>
                  </table>
                  <div style="margin-top: 16px; padding: 12px; background: #fff; border: 1px solid #e2e8f0;">
                    <p style="margin: 0; white-space: pre-wrap;">${validatedData.message}</p>
                  </div>
                </div>
              </div>
            `,
          });
        }
      } catch (mailError) {
        console.error("Nodemailer sending error:", mailError);
      }

      return NextResponse.json({
        success: true,
        message:
          "Thank you. Your enquiry has been received by Udaipur Gateway. Our team will respond to your general information question. For current availability, rates or reservations, please contact The Ananta Udaipur directly.",
      });
    }
  } catch (error) {
    console.error("API error in /api/enquiry:", error);
    return NextResponse.json(
      { success: false, message: "Invalid form submission. Please check all required fields." },
      { status: 400 }
    );
  }
}
