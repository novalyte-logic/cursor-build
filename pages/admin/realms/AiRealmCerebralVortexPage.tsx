import RealmWrapper from "../../../components/admin/realms/RealmWrapper";
import RealmSwitcher from "../../../components/admin/realms/RealmSwitcher";
import AiCerebralVortex from "../../../components/admin/realms/CerebralVortex/AiCerebralVortex";

export default function AiRealmCerebralVortexPage() {
  return (
    <RealmWrapper bg="linear-gradient(180deg,#000016,#000)">
      <RealmSwitcher />

      <h1 className="text-3xl font-bold mb-4">Cerebral Vortex Engine</h1>
      <p className="text-text-secondary text-sm mb-8">
        A dense cognitive storm where Novalyte™ AI’s thoughts spiral, 
        compress, and accelerate into overcharged intelligence vortices.
      </p>

      <div className="h-[800px] rounded-xl border border-electric-blue/20 bg-black/40 p-4">
        <AiCerebralVortex />
      </div>
    </RealmWrapper>
  );
}
