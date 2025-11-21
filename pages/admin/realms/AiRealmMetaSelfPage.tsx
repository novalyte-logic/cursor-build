import RealmWrapper from "../../../components/admin/realms/RealmWrapper";
import RealmSwitcher from "../../../components/admin/realms/RealmSwitcher";
import AiMetaSelfField from "../../../components/admin/realms/MetaSelf/AiMetaSelfField";

export default function AiRealmMetaSelfPage() {
  return (
    <RealmWrapper bg="linear-gradient(180deg,#000012,#000005)">
      <RealmSwitcher />
      <h1 className="text-3xl font-bold mb-4">Meta-Self Observatory</h1>
      <p className="text-text-secondary text-sm mb-8">
        The introspective chamber where Novalyte™ AI perceives its own
        architecture, thoughts, and evolving cognitive structure.
      </p>
      <div className="h-[800px] rounded-xl border border-electric-blue/20
                      bg-black/40 p-4">
        <AiMetaSelfField />
      </div>
    </RealmWrapper>
  );
}
