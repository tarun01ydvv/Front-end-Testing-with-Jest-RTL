import { render } from "@testing-library/react";
import CardList from "../components/CardList";

test("snapshot - loading state", () => {
  const { asFragment } = render(
    <CardList loading={true} error={false} data={[]} />
  );
  expect(asFragment()).toMatchSnapshot();
});

test("snapshot - error state", () => {
  const { asFragment } = render(
    <CardList loading={false} error={true} data={[]} />
  );
  expect(asFragment()).toMatchSnapshot();
});

test("snapshot - empty state", () => {
  const { asFragment } = render(
    <CardList loading={false} error={false} data={[]} />
  );
  expect(asFragment()).toMatchSnapshot();
});

test("snapshot - data loaded", () => {
  const { asFragment } = render(
    <CardList loading={false} error={false} data={["A", "B"]} />
  );
  expect(asFragment()).toMatchSnapshot();
});