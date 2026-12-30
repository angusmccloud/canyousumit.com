import React from "react";
import { Text, Container } from '../';
import { colorPalette } from '../../consts';
// import iconWhite from '../../assets/images/iconWhite.png';

const NumberCell = (provided, snapshot, squareSize, item, locked, cellId, clickToMove) => {
  const colors = colorPalette();
  const selected = clickToMove.enabled && clickToMove.selectedId === item.id;

  const handleClick = (event) => {
    // Don't also trigger the click on the square (or bank) this number is sitting in
    event.stopPropagation();
    clickToMove.onClick(cellId, item.id);
  };

  return (
    <Container
      ref={provided.innerRef}
      {...provided.draggableProps}
      {...provided.dragHandleProps}
      onClick={clickToMove.enabled ? handleClick : undefined}
      style={{
        userSelect: "none",
        position: 'relative',
        height: squareSize,
        width: squareSize,
        borderRadius: squareSize * .2,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: locked ?
          colors.lockedCell
          : selected ? colors.textHighlight : colors.cell,
        color: colors.white,
        ...(clickToMove.enabled && !locked && { cursor: 'pointer' }),
        ...provided.draggableProps.style
      }}
    >
      <Text size='XXL' component="div" weight='medium' color={locked ? colors.lockedCellText : colors.cellText}>
        {item.value.toString()}
      </Text>
      {/* {locked &&
        <img src={iconWhite} alt="locked" style={{
          height: squareSize * .2,
          width: squareSize * .2,
          position: 'absolute',
          top: squareSize * .1,
          left: squareSize * .1,
          zIndex: '1'
        }}/>
      } */}
    </Container>
  );
}

export default NumberCell;
