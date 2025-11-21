import RealmWrapper from "../../../components/admin/realms/RealmWrapper";
import RealmSwitcher from "../../../components/admin/realms/RealmSwitcher";
import AiConduitNetwork from "../../../components/admin/realms/NeuralConduit/AiConduitNetwork";

export default function AiRealmNeuralConduitPage() {
  return (
    <RealmWrapper bg="linear-gradient(180deg,#000013,#000)">
      <RealmSwitcher />

      <h1 className="text-3xl font-bold mb-4">Neural Conduit Network</h1>
      <p className="text-text-secondary text-sm mb-8">
        A living pathway grid where Novalyte™ AI routes signals, ideas,
        and internal processes across radiant neural conduits.
      </p>

      <div className="h-[800px] rounded-xl border border-electric-blue/20 
                      bg-black/40 p-4">
        <AiConduitNetwork />
      </div>
    </RealmWrapper>
  );
}
