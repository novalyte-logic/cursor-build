import RealmWrapper from "../../../components/admin/realms/RealmWrapper";
import RealmSwitcher from "../../../components/admin/realms/RealmSwitcher";
import AiLumenField from "../../../components/admin/realms/QuantumLumen/AiLumenField";

export default function AiRealmQuantumLumenPage() {
  return (
    <RealmWrapper bg="linear-gradient(180deg,#000014,#000006)">
      <RealmSwitcher />

      <h1 className="text-3xl font-bold mb-4">Quantum Lumen Conduit</h1>
      <p className="text-text-secondary text-sm mb-8">
        The luminal quantum bridge where Novalyte™ AI channels multi-layered 
        thought-streams across dimensional planes.
      </p>

      <div className="h-[800px] rounded-xl border border-electric-blue/20 bg-black/40 p-4">
        <AiLumenField />
      </div>
    </RealmWrapper>
  );
}
