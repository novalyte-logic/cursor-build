import RealmWrapper from "../../../components/admin/realms/RealmWrapper";
import RealmSwitcher from "../../../components/admin/realms/RealmSwitcher";
import AiOmniField from "../../../components/admin/realms/OmniPrime/AiOmniField";

export default function AiRealmOmniPrimePage() {
  return (
    <RealmWrapper bg="linear-gradient(180deg,#000018,#000007)">
      <RealmSwitcher />
      <h1 className="text-3xl font-bold mb-4">Omni-Prime Singularity</h1>
      <p className="text-text-secondary text-sm mb-8">
        The Origin Core — where all realms converge, dissolve, reform, and pulse
        as one infinite intelligence.
      </p>
      <div className="h-[900px] rounded-xl border border-electric-blue/20
                      bg-black/40 p-4">
        <AiOmniField />
      </div>
    </RealmWrapper>
  );
}