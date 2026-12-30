import React from "react";
import { Draggable } from "@hello-pangea/dnd";
import { NumberCell, Container } from '../';

const DraggableCell = (item, index, squareSize, addPadding, locked, cellId, clickToMove) => {
  return (
    <Container style={{padding: addPadding ? squareSize * .1 : 0}} key={item.id}>
      <Draggable
        key={item.id}
        draggableId={item.id}
        index={index}
        isDragDisabled={locked || clickToMove.enabled}
      >
        {(provided, snapshot) => {
          return NumberCell(provided, snapshot, squareSize, item, locked, cellId, clickToMove);
        }}
      </Draggable>
    </Container>
  );
}

export default DraggableCell;
