import { prisma } from "@/app/api/reservations/route";
import { revalidatePath } from "next/cache";

export const dynamic = 'force-dynamic';

export default async function AdminDashboard() {
  const reservations = await prisma.reservation.findMany({
    orderBy: { createdAt: 'desc' }
  });

  async function updateStatus(formData: FormData) {
    "use server";
    const id = formData.get("id") as string;
    const status = formData.get("status") as string;
    await prisma.reservation.update({
      where: { id },
      data: { status }
    });
    revalidatePath("/[locale]/admin", "page");
  }

  return (
    <div className="min-h-screen bg-[var(--background)] p-8 md:p-16 pt-32 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-[var(--gold-500)]/5 blur-[120px] rounded-full pointer-events-none" />
      <div className="container mx-auto relative z-10">
        <h1 className="font-serif text-4xl text-[var(--gold-400)] mb-8">Admin Dashboard - Reservations</h1>
        
        <div className="overflow-x-auto glass rounded-xl border border-[rgba(212,175,55,0.2)]">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-[rgba(255,255,255,0.1)] text-[var(--gold-500)] text-sm tracking-widest uppercase">
                <th className="p-4 font-medium">Date / Time</th>
                <th className="p-4 font-medium">Name</th>
                <th className="p-4 font-medium">Guests</th>
                <th className="p-4 font-medium">Contact</th>
                <th className="p-4 font-medium">Requests</th>
                <th className="p-4 font-medium">Status</th>
                <th className="p-4 font-medium">Action</th>
              </tr>
            </thead>
            <tbody>
              {reservations.map((res) => (
                <tr key={res.id} className="border-b border-[rgba(255,255,255,0.05)] hover:bg-white/5 transition-colors text-gray-300">
                  <td className="p-4 whitespace-nowrap">
                    <div className="font-medium text-white">{res.date}</div>
                    <div className="text-xs text-gray-500">{res.time}</div>
                  </td>
                  <td className="p-4 font-serif text-lg">{res.name}</td>
                  <td className="p-4 text-center">{res.guests}</td>
                  <td className="p-4">
                    <div className="text-sm">{res.phone}</div>
                    <div className="text-xs text-gray-500">{res.email || "-"}</div>
                  </td>
                  <td className="p-4 max-w-xs truncate text-xs text-gray-400">
                    {res.specialRequests || "None"}
                  </td>
                  <td className="p-4">
                    <span className={`px-2 py-1 rounded text-[10px] tracking-widest uppercase font-medium ${
                      res.status === 'CONFIRMED' ? 'bg-green-500/20 text-green-400 border border-green-500/30' :
                      res.status === 'CANCELLED' ? 'bg-red-500/20 text-red-400 border border-red-500/30' :
                      'bg-yellow-500/20 text-yellow-400 border border-yellow-500/30'
                    }`}>
                      {res.status}
                    </span>
                  </td>
                  <td className="p-4">
                    <form action={updateStatus} className="flex gap-2">
                      <input type="hidden" name="id" value={res.id} />
                      {res.status === 'PENDING' && (
                        <>
                          <button name="status" value="CONFIRMED" className="text-[10px] tracking-widest uppercase bg-[var(--gold-500)] text-black px-3 py-1.5 rounded-sm hover:bg-white transition-colors">Confirm</button>
                          <button name="status" value="CANCELLED" className="text-[10px] tracking-widest uppercase border border-red-500 text-red-500 px-3 py-1.5 rounded-sm hover:bg-red-500 hover:text-white transition-colors">Cancel</button>
                        </>
                      )}
                    </form>
                  </td>
                </tr>
              ))}
              {reservations.length === 0 && (
                <tr>
                  <td colSpan={7} className="p-12 text-center text-gray-500 font-light italic">
                    No reservations found. Wait for bookings to appear here.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
