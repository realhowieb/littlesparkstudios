import { NextRequest, NextResponse } from "next/server";
import { paidOrder, signedFile, verifyDownloadToken } from "@/lib/payments";
export const runtime = "nodejs";
export async function GET(req: NextRequest) {
 const session=verifyDownloadToken(req.nextUrl.searchParams.get("token") || "");
 if(!session)return new NextResponse("This download link is invalid or has expired. Contact BookHSF@hsfinest.com for help.",{status:403,headers:{"Cache-Control":"no-store","Referrer-Policy":"no-referrer"}});
 try {const order=await paidOrder(session);if(!order)return new NextResponse("This order is not available for download.",{status:403,headers:{"Cache-Control":"no-store"}});
 return NextResponse.redirect(await signedFile(order.product.file),{status:303,headers:{"Cache-Control":"no-store","Referrer-Policy":"no-referrer","X-Robots-Tag":"noindex, nofollow"}});
 }catch{return new NextResponse("Download temporarily unavailable. Please retry or contact BookHSF@hsfinest.com.",{status:503,headers:{"Cache-Control":"no-store"}});}
}
