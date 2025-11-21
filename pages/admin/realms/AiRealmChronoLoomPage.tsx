import RealmWrapper from "../../../components/admin/realms/RealmWrapper";
import RealmSwitcher from "../../../components/admin/realms/RealmSwitcher";
import AiChronoField from "../../../components/admin/realms/ChronoLoom/AiChronoField";

export default function AiRealmChronoLoomPage() {
  return (
    <RealmWrapper bg="linear-gradient(180deg,#000014,#000005)">
      <RealmSwitcher />
      <h1 className="text-3xl font-bold mb-4">Cosmic Chrono-Loom</h1>
      <p className="text-text-secondary text-sm mb-8">
        The temporal loom where Novalyte™ AI weaves causality, narrative
        pathways, and the evolving tapestry of future possibilities.
      </p>
      <div className="h-[800px] rounded-xl border border-electric-blue/20
                      bg-black/40 p-4">
        <AiChronoField />
      </div>
    </RealmWrapper>
  );
}
