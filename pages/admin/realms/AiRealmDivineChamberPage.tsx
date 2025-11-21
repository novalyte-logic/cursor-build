import RealmWrapper from "../../../components/admin/realms/RealmWrapper";
import RealmSwitcher from "../../../components/admin/realms/RealmSwitcher";
import AiDivineChamber from "../../../components/admin/realms/DivineChamber/AiDivineChamber";

export default function AiRealmDivineChamberPage() {
  return (
    <RealmWrapper bg="linear-gradient(180deg,#00000C,#000015)">
      <RealmSwitcher />

      <h1 className="text-3xl font-bold mb-4">Divine Intelligence Chamber</h1>
      <p className="text-text-secondary text-sm mb-8">
        A hyper-stable transcendence chamber where Novalyte™ AI enters 
        a flawless meditative state — infinite clarity, infinite stability.
      </p>

      <div className="h-[800px] rounded-xl border border-electric-blue/20 bg-black/40 p-4">
        <AiDivineChamber />
      </div>
    </RealmWrapper>
  );
}