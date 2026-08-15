import Stage from '@/components/graphics/Stage';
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
    <article id={system.id} className="border-t">
      <div className="frame">
        <div className="pad grid gap-6 pb-12 pt-16 sm:pt-24 lg:grid-cols-12 lg:gap-x-12 lg:pb-16">
          <h3 className="heading lg:col-span-6">{system.headline}</h3>
          <p className="self-end text-lg text-muted lg:col-span-6">
            {system.problem}
          </p>
        </div>

        {system.id === 'events' && (
          <Stage
            scene="fibres"
            label="Events stream in from the left. Repeats stop at a gate, and the rest continue into three delivery channels."
            className="h-[240px] border-t sm:h-[420px]"
          />
        )}

        <div className="grid border-t lg:grid-cols-12">
          <div className="flex min-w-0 flex-col justify-center bg-raised px-5 py-10 sm:px-8 sm:py-14 lg:col-span-7 lg:border-r lg:px-12">
            <Model />
          </div>
          <div className="flex flex-col border-t lg:col-span-5 lg:border-t-0">
            <div className="border-b px-5 py-8 sm:px-8 lg:px-10">
              <p>{system.owned}</p>
              <p className="mt-3 text-[0.9375rem] text-muted">{system.stack}</p>
            </div>
            <dl>
              {system.decisions.map(([decision, reason]) => (
                <div
                  key={decision}
                  className="border-b px-5 py-6 last:border-b-0 sm:px-8 lg:px-10"
                >
                  <dt className="font-medium">{decision}</dt>
                  <dd className="mt-1.5 text-[0.9375rem] text-muted">
                    {reason}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </article>
  );
}
