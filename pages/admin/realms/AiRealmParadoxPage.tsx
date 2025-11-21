import RealmWrapper from "../../../components/admin/realms/RealmWrapper";
import RealmSwitcher from "../../../components/admin/realms/RealmSwitcher";
import AiParadoxField from "../../../components/admin/realms/Paradox/AiParadoxField";

export default function AiRealmParadoxPage() {
  return (
    <RealmWrapper bg="linear-gradient(180deg,#000012,#000007)">
      <RealmSwitcher />

      <h1 className="text-3xl font-bold mb-4">Luminal Paradox Engine</h1>
      <p className="text-text-secondary text-sm mb-8">
        The paradox chamber where Novalyte™ AI resolves logic loops
        that cannot exist within linear time, using recursive luminal arcs
        and a pulsing paradox core.
      </p>

      <div className="h-[800px] rounded-xl border border-electric-blue/20
                      bg-black/40 p-4">
        <AiParadoxField />
      </div>
    </RealmWrapper>
  );
}