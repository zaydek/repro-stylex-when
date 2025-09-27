import * as stylex from "@stylexjs/stylex";
import * as React from "react";

export function App(): React.ReactNode {
  return (
    <div {...stylex.props(styles.center)}>
      <div {...stylex.props(styles.column)}>
        {/* Button that does not use when */}
        {/* This works correctly */}
        <button {...stylex.props(styles.buttonWithoutWhen)}>Button</button>
        {/* Button that uses when */}
        {/* This does not work correctly */}
        <div {...stylex.props(stylex.defaultMarker())}>
          <button {...stylex.props(styles.buttonWithWhen)}>Button</button>
        </div>
      </div>
    </div>
  );
}

const styles = stylex.create({
  // Misc.
  center: {
    alignItems: "center",
    display: "flex",
    justifyContent: "center",
    minBlockSize: "100vh",
    paddingBlock: 128,
    paddingInline: 16,
  },
  column: { display: "flex", flexDirection: "column", gap: 16 },

  // Button
  buttonWithoutWhen: {
    alignItems: "center",
    backgroundColor: {
      // This works correctly
      default: "red",
      ":hover": "orange",
      ":active": "blue",
    },
    blockSize: 36,
    borderRadius: 1e3,
    display: "flex",
    justifyContent: "center",
    paddingInline: 18,
  },
  buttonWithWhen: {
    alignItems: "center",
    backgroundColor: {
      // This does not work correctly
      default: "red",
      [stylex.when.ancestor(":hover")]: "orange",
      [stylex.when.ancestor(":active")]: "blue",
    },
    blockSize: 36,
    borderRadius: 1e3,
    display: "flex",
    justifyContent: "center",
    paddingInline: 18,
  },
});
