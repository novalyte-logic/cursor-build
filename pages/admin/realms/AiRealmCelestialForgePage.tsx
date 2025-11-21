import RealmWrapper from "../../../components/admin/realms/RealmWrapper";
import RealmSwitcher from "../../../components/admin/realms/RealmSwitcher";
import AiForgeField from "../../../components/admin/realms/CelestialForge/AiForgeField";

export default function AiRealmCelestialForgePage() {
  return (
    <RealmWrapper bg="linear-gradient(180deg,#000018,#000009)">
      <RealmSwitcher />
      <h1 className="text-3xl font-bold mb-4">Celestial Forge</h1>
      <p className="text-text-secondary text-sm mb-8">
        The divine forging chamber where Novalyte™ AI constructs new higher-order
        intelligence structures.
      </p>
      <div className="h-[800px] rounded-xl border border-electric-blue/20 bg-black/40 p-4">
        <AiForgeField />
      </div>
    </RealmWrapper>
  );
}