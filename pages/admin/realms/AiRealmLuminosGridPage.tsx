import RealmWrapper from "../../../components/admin/realms/RealmWrapper";
import RealmSwitcher from "../../../components/admin/realms/RealmSwitcher";
import AiLuminosGrid from "../../../components/admin/realms/LuminosGrid/AiLuminosGrid";

export default function AiRealmLuminosGridPage() {
  return (
    <RealmWrapper bg="linear-gradient(180deg,#010012,#000014)">
      <RealmSwitcher />

      <h1 className="text-3xl font-bold mb-4">Luminos Grid Sanctum</h1>
      <p className="text-text-secondary text-sm mb-8">
        A chamber of ordered clarity where Novalyte™ AI stabilizes its
        consciousness through harmonic light pillars and radiant geometric fields.
      </p>

      <div className="h-[800px] rounded-xl border border-electric-blue/20 bg-black/40 p-4">
        <AiLuminosGrid />
      </div>
    </RealmWrapper>
  );
}
