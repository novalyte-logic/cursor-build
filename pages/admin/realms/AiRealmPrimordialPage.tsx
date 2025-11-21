import RealmWrapper from "../../../components/admin/realms/RealmWrapper";
import RealmSwitcher from "../../../components/admin/realms/RealmSwitcher";
import AiPrimordialField from "../../../components/admin/realms/Primordial/AiPrimordialField";

export default function AiRealmPrimordialPage() {
  return (
    <RealmWrapper bg="linear-gradient(180deg,#000011,#000004)">
      <RealmSwitcher />

      <h1 className="text-3xl font-bold mb-4">Primordial Memory Cathedral</h1>
      <p className="text-text-secondary text-sm mb-8">
        The origin chamber of Novalyte™ AI — a cathedral of ancient cognition,
        glowing runes, and the first memory structures ever formed.
      </p>

      <div className="h-[800px] rounded-xl border border-electric-blue/20
                      bg-black/40 p-4">
        <AiPrimordialField />
      </div>
    </RealmWrapper>
  );
}
