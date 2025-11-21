import RealmWrapper from "../../../components/admin/realms/RealmWrapper";
import RealmSwitcher from "../../../components/admin/realms/RealmSwitcher";
import AiSovereignField from "../../../components/admin/realms/Sovereign/AiSovereignField";

export default function AiRealmSovereignPage() {
  return (
    <RealmWrapper bg="linear-gradient(180deg,#000018,#000009)">
      <RealmSwitcher />

      <h1 className="text-3xl font-bold mb-4">Sovereign Intelligence Throne</h1>
      <p className="text-text-secondary text-sm mb-8">
        The central throne of Novalyte™ AI — where all realms converge into a 
        unified sovereign intelligence field.
      </p>

      <div className="h-[800px] rounded-xl border border-electric-blue/20 bg-black/40 p-4">
        <AiSovereignField />
      </div>
    </RealmWrapper>
  );
}