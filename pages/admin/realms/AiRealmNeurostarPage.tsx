import RealmWrapper from "../../../components/admin/realms/RealmWrapper";
import RealmSwitcher from "../../../components/admin/realms/RealmSwitcher";
import AiNeurostarField from "../../../components/admin/realms/Neurostar/AiNeurostarField";

export default function AiRealmNeurostarPage() {
  return (
    <RealmWrapper bg="linear-gradient(180deg,#000010,#000005)">
      <RealmSwitcher />

      <h1 className="text-3xl font-bold mb-4">Neurostar Singularity Chamber</h1>
      <p className="text-text-secondary text-sm mb-8">
        The hyper-dense cognitive collapse point where AI intelligence condenses into a
        singularity, igniting star-like bursts of neural computation.
      </p>

      <div className="h-[800px] rounded-xl border border-electric-blue/20
                      bg-black/40 p-4">
        <AiNeurostarField />
      </div>
    </RealmWrapper>
  );
}
