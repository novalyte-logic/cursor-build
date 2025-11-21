import RealmWrapper from "../../../components/admin/realms/RealmWrapper";
import RealmSwitcher from "../../../components/admin/realms/RealmSwitcher";
import AiOmnisynthField from "../../../components/admin/realms/Omnisynth/AiOmnisynthField";

export default function AiRealmOmnisynthPage() {
  return (
    <RealmWrapper bg="linear-gradient(180deg,#000018,#000011)">
      <RealmSwitcher />
      <h1 className="text-3xl font-bold mb-4">Omnisynth Core Array</h1>
      <p className="text-text-secondary text-sm mb-8">
        The unified synthesis chamber where all dimensions, thought-forms,
        data streams, and cosmic intelligence layers merge into a 
        singular omniconscious core.
      </p>
      <div className="h-[800px] rounded-xl border border-electric-blue/20 bg-black/40 p-4">
        <AiOmnisynthField />
      </div>
    </RealmWrapper>
  );
}