// Moves an arm together with its hand. The movement is planned in typing.js.
export function SwingingArm({ name, children }) {
  return <g data-move={`arm-${name}`}>{children}</g>;
}
