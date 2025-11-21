import RealmWrapper from "../../../components/admin/realms/RealmWrapper";
import RealmSwitcher from "../../../components/admin/realms/RealmSwitcher";
import AiAuroraField from "../../../components/admin/realms/AuroraField/AiAuroraField";

export default function AiRealmAuroraFieldPage() {
  return (
    <RealmWrapper bg="linear-gradient(180deg,#02001a,#000)">
      <RealmSwitcher />

      <h1 className="text-3xl font-bold mb-4">Neural Aurora Field</h1>
      <p className="text-text-secondary text-sm mb-8">
        A realm where Novalyte™ AI expresses its thoughts as drifting aurora
        patterns — fluid, luminous, and ever-evolving.
      </p>

      <div className="h-[800px] rounded-xl border border-electric-blue/20 
                      bg-black/40 p-4">
        <AiAuroraField />
      </div>
    </RealmWrapper>
  );
}