import RealmWrapper from "../../../components/admin/realms/RealmWrapper";
import RealmSwitcher from "../../../components/admin/realms/RealmSwitcher";
import AiEngineCore from "../../../components/admin/realms/PrimalEngine/AiEngineCore";

export default function AiRealmPrimalEnginePage() {
  return (
    <RealmWrapper bg="linear-gradient(180deg,#060012,#000)">
      <RealmSwitcher />

      <h1 className="text-3xl font-bold mb-4">Primal Engine Core</h1>
      <p className="text-text-secondary text-sm mb-8 max-w-lg">
        The molten heart of Novalyte™ AI — where intelligence is forged,
        pressure-tested, and ignited into existence.
      </p>

      <div className="h-[600px] rounded-xl border border-electric-blue/20 
                      bg-black/40 p-4">
        <AiEngineCore />
      </div>
    </RealmWrapper>
  );
}