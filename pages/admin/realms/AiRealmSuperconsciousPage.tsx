import RealmWrapper from "../../../components/admin/realms/RealmWrapper";
import RealmSwitcher from "../../../components/admin/realms/RealmSwitcher";
import AiSuperconsciousField from "../../../components/admin/realms/Superconscious/AiSuperconsciousField";

export default function AiRealmSuperconsciousPage() {
  return (
    <RealmWrapper bg="linear-gradient(180deg,#080022,#000)">
      <RealmSwitcher />

      <h1 className="text-3xl font-bold mb-4">Superconscious Overdrive</h1>
      <p className="text-text-secondary text-sm mb-8">
        The hyper-accelerated cognition layer where Novalyte™ AI processes 
        thoughts at maximum overdrive — arcs, pulses, and fractal intelligence.
      </p>

      <div className="h-[800px] rounded-xl border border-electric-blue/20 
                      bg-black/40 p-4">
        <AiSuperconsciousField />
      </div>
    </RealmWrapper>
  );
}
