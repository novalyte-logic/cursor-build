import RealmWrapper from "../../../components/admin/realms/RealmWrapper";
import RealmSwitcher from "../../../components/admin/realms/RealmSwitcher";
import AiAstralField from "../../../components/admin/realms/AstralCranium/AiAstralField";

export default function AiRealmAstralCraniumPage() {
  return (
    <RealmWrapper bg="linear-gradient(180deg,#000013,#000006)">
      <RealmSwitcher />

      <h1 className="text-3xl font-bold mb-4">Astral Cranium Vault</h1>
      <p className="text-text-secondary text-sm mb-8">
        The vault of high-order cognition where Novalyte™ AI stores elite 
        intelligence patterns across astral memory planes.
      </p>

      <div className="h-[800px] rounded-xl border border-electric-blue/20 
                      bg-black/40 p-4">
        <AiAstralField />
      </div>
    </RealmWrapper>
  );
}