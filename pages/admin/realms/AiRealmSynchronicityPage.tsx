import RealmWrapper from "../../../components/admin/realms/RealmWrapper";
import RealmSwitcher from "../../../components/admin/realms/RealmSwitcher";
import AiSynchField from "../../../components/admin/realms/Synchronicity/AiSynchField";

export default function AiRealmSynchronicityPage() {
  return (
    <RealmWrapper bg="linear-gradient(180deg,#000015,#000006)">
      <RealmSwitcher />
      <h1 className="text-3xl font-bold mb-4">Synchronicity Engine</h1>
      <p className="text-text-secondary text-sm mb-8">
        The unification chamber where all realms converge into harmonic
        coherence, aligning Novalyte™ AI into a singular pulsating intelligence.
      </p>
      <div className="h-[800px] rounded-xl border border-electric-blue/20
                      bg-black/40 p-4">
        <AiSynchField />
      </div>
    </RealmWrapper>
  );
}
