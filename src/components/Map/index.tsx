import React, {ReactNode} from 'react';

interface MapProps<T> {
  data: T[];
  render: (item: T, index: number) => ReactNode;
}

function Map<T>({data, render}: MapProps<T>): ReactNode {
  return (
    <>
      {data.map((item, index) => (
        <React.Fragment key={index}>{render(item, index)}</React.Fragment>
      ))}
    </>
  );
}

export default Map;
