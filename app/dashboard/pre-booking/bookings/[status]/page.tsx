import PreBooking from "../../../../components/PreBooking";
export default async function Page({ params }: { params: Promise<{ status: string }> }) { const { status } = await params; return <PreBooking view={status} />; }
