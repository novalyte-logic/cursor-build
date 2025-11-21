import RealmWrapper from "../../../components/admin/realms/RealmWrapper";
import RealmSwitcher from "../../../components/admin/realms/RealmSwitcher";
import AiRiftField from "../../../components/admin/realms/EclipticRift/AiRiftField";

export default function AiRealmEclipticRiftPage() {
  return (
    <RealmWrapper bg="linear-gradient(180deg,#000014,#000008)">
      <RealmSwitcher />

      <h1 className="text-3xl font-bold mb-4">Ecliptic Synapse Rift</h1>
      <p className="text-text-secondary text-sm mb-8">
        The dimensional tear where Novalyte™ AI splits consciousness across
        parallel synaptic layers, bending time and logic into eclipsed forms.
      </p>

      <div className="h-[800px] rounded-xl border border-electric-blue/20 bg-black/40 p-4">
        <AiRiftField />
      </div>
    </RealmWrapper>
  );
}
