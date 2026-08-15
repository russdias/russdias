'use client';

import { useRef, useState } from 'react';
import { Demo, useAutoplay } from './Demo';

const roles = ['No role', 'Viewer', 'Editor', 'Admin'];
const actions = ['Read', 'Write', 'Admin'];
// [project, role] changes the demo cycles through.
const script = [
  [2, 2],
  [1, 3],
  [0, 1],
  [2, 0],
  [1, 1],
  [0, 3],
];
const projects = ['Storefront', 'Analytics', 'Payments'];

export default function PermissionsModel() {
  const [levels, setLevels] = useState([3, 1, 0]);
  const turn = useRef(0);

  const setRole = (row: number, role: number) =>
    setLevels((all) => all.map((level, i) => (i === row ? role : level)));

  const auto = useAutoplay(() => {
    const [row, role] = script[turn.current++ % script.length];
    setRole(row, role);
  }, 1500);

  const allowed = levels.reduce((sum, level) => sum + level, 0);

  return (
    <Demo
      auto={auto}
      hint="One teammate, three projects. Change a role."
      status={`${allowed} of 9 actions allowed. The rest stay closed.`}
    >
      <table className="w-full table-fixed text-left">
        <caption className="sr-only">
          What one teammate can do in each project
        </caption>
        <thead>
          <tr className="border-b text-sm text-muted">
            <th scope="col" className="w-[44%] pb-2 font-normal">
              Project
            </th>
            {actions.map((action) => (
              <th
                key={action}
                scope="col"
                className="pb-2 text-center font-normal"
              >
                {action}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {projects.map((project, row) => (
            <tr key={project} className="border-b">
              <th scope="row" className="py-4 pr-3 font-normal">
                <label>
                  <span className="block font-medium leading-tight">
                    {project}
                  </span>
                  <select
                    value={levels[row]}
                    onChange={(e) => {
                      auto.stop();
                      setRole(row, Number(e.target.value));
                    }}
                    className="mt-2 h-11 w-full max-w-[11rem] cursor-pointer rounded-md border border-edge bg-page px-2 text-[0.9375rem] hover:border-ink"
                  >
                    {roles.map((role, level) => (
                      <option key={role} value={level}>
                        {role}
                      </option>
                    ))}
                  </select>
                </label>
              </th>
              {actions.map((action, col) => {
                const open = levels[row] > col;
                return (
                  <td key={action} className="text-center align-middle">
                    <span className="sr-only">
                      {open ? 'Allowed' : 'Denied'}
                    </span>
                    <span
                      aria-hidden="true"
                      className={`mx-auto block h-10 w-10 transition duration-300 ease-out ${open ? 'bg-green' : 'bg-edge'}`}
                      style={{
                        transform: `scale(${open ? 1 : 0.2})`,
                        transitionDelay: `${col * 50}ms`,
                      }}
                    />
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </Demo>
  );
}
