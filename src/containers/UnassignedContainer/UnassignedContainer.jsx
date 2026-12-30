import React from "react";
import { Droppable } from "@hello-pangea/dnd";
import { DraggableCell, Container } from '../../components';
import { colorPalette, droppableCellPadding } from '../../consts';

const UnassignedContainer = (cell, squareSize, gridSize, showSums, clickToMove) => {
  const colors = colorPalette();
  return (
    <Container key={cell.id}>
      <Droppable droppableId={cell.id} key={cell.id}>
        {(provided, snapshot) => {
          return (
            <Container
              {...provided.droppableProps}
              ref={provided.innerRef}
              onClick={clickToMove.enabled ? () => clickToMove.onClick(cell.id) : undefined}
              style={{
                background: snapshot.isDraggingOver
                  ? colors.hoverBackground
                  : "none",
                width: ((squareSize + (droppableCellPadding * 2)) * gridSize) - (droppableCellPadding * 2) + (showSums ? 45 : 0),
                minHeight: (squareSize * 3),
                borderRadius: squareSize * .2,
                borderWidth: 2,
                border: 'solid',
                borderColor: snapshot.isDraggingOver
                  ? colors.darkBlue
                  : colors.primaryBlue,
                display: 'flex',
                flexDirection: 'row',
                alignItems: "flex-start",
                flexWrap: 'wrap',
                justifyContent: 'space-evenly',
              }}
            >
              {cell.items.map((item, index) => {
                return DraggableCell(item, index, squareSize, true, false, cell.id, clickToMove);
              })}
              {provided.placeholder}
            </Container>
          );
        }}
      </Droppable>
    </Container>
  );
};

export default UnassignedContainer;
