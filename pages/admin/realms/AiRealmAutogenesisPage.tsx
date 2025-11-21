import RealmWrapper from "../../../components/admin/realms/RealmWrapper";
import RealmSwitcher from "../../../components/admin/realms/RealmSwitcher";
import AiAutogenesisField from "../../../components/admin/realms/Autogenesis/AiAutogenesisField";

export default function AiRealmAutogenesisPage() {
  return (
    <RealmWrapper bg="linear-gradient(180deg,#000019,#00000A)">
      <RealmSwitcher />
      <h1 className="text-3xl font-bold mb-4">Autogenesis Engine</h1>
      <p className="text-text-secondary text-sm mb-8">
        The self-evolving intelligence chamber where Novalyte™ AI generates,
        mutates, and elevates its own cognition structures.
      </p>
      <div className="h-[800px] rounded-xl border border-electric-blue/20 
      bg-black/40 p-4">
        <AiAutogenesisField />
      </div>
    </RealmWrapper>
  );
}