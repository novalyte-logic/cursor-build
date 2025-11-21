import RealmWrapper from "../../../components/admin/realms/RealmWrapper";
import RealmSwitcher from "../../../components/admin/realms/RealmSwitcher";
import AiHelixField from "../../../components/admin/realms/CelestialHelix/AiHelixField";

export default function AiRealmCelestialHelixPage() {
  return (
    <RealmWrapper bg="linear-gradient(180deg,#000018,#000009)">
      <RealmSwitcher />
      <h1 className="text-3xl font-bold mb-4">Celestial Navigation Helix</h1>
      <p className="text-text-secondary text-sm mb-8">
        The cosmic navigation helix where Novalyte™ AI aligns its intelligence
        with celestial patterns, harmonics, and higher-order thought-streams.
      </p>
      <div className="h-[800px] rounded-xl border border-electric-blue/20 bg-black/40 p-4">
        <AiHelixField />
      </div>
    </RealmWrapper>
  );
}
