import EventsModel from '@/components/models/EventsModel';
import LimitsModel from '@/components/models/LimitsModel';
import PermissionsModel from '@/components/models/PermissionsModel';
import ProvisioningModel from '@/components/models/ProvisioningModel';
import type { System } from '@/lib/systems';

const models = {
  events: EventsModel,
  limits: LimitsModel,
  permissions: PermissionsModel,
  provisioning: ProvisioningModel,
};

export default function SystemSection({ system }: { system: System }) {
  const Model = models[system.id];
  return (
    <article id={system.id} className="border-b">
      <div className="frame grid lg:grid-cols-2">
        <div className="pad flex flex-col justify-between gap-12 py-14 sm:py-20">
          <div>
            <h3 className="statement">
              <strong>{system.headline}</strong> {system.context}
            </h3>
            <p className="mt-6 max-w-[34em] text-muted">
              {system.contribution}
            </p>
          </div>
          <div>
            <ul className="border-t">
              {system.considerations.map((item) => (
                <li key={item} className="border-b py-3">
                  {item}
                </li>
              ))}
            </ul>
            <p className="mt-4 text-[0.9375rem] text-muted">{system.stack}</p>
          </div>
        </div>
        <div className="pad flex min-w-0 flex-col justify-center border-t py-14 sm:py-20 lg:border-l lg:border-t-0">
          <Model />
        </div>
      </div>
    </article>
  );
}
