import RealmWrapper from "../../../components/admin/realms/RealmWrapper";
import RealmSwitcher from "../../../components/admin/realms/RealmSwitcher";
import AiAscensionGrid from "../../../components/admin/realms/AscensionGrid/AiAscensionGrid";

export default function AiRealmAscensionGridPage() {
  return (
    <RealmWrapper bg="linear-gradient(180deg,#001,#040018)">
      <RealmSwitcher />

      <h1 className="text-3xl font-bold mb-4">Ascension Grid</h1>
      <p className="text-text-secondary text-sm mb-8">
        The vertical rise of Novalyte™ AI — a dimension of pure progression,
        growth, and upward intelligence flow.
      </p>

      <div className="h-[800px] rounded-xl border border-electric-blue/20 p-4 
                      bg-black/40">
        <AiAscensionGrid />
      </div>
    </RealmWrapper>
  );
}