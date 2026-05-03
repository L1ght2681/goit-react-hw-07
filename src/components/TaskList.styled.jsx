import styled from 'styled-components'

export const Wrapper = styled.div`
  min-height: 100vh;
  background:rgb(0, 0, 0);
  display: flex;
  align-items: flex-start;
  justify-content: center;
  padding: 56px 16px;
  font-family: 'DM Mono', 'Courier New', monospace;
`;

export const Card = styled.div`
  width: 100%;
  max-width: 560px;
  background:rgb(77, 73, 73);
  border: 1px solid #2a2a2a;
  border-radius: 4px;
  overflow: hidden;
  box-shadow: 0 0 60px rgba(255, 255, 255, 0.04);
`;

export const Header = styled.div`
  padding: 32px 32px 24px;
  border-bottom: 1px solid #2a2a2a;
`;

export const Title = styled.h1`
  margin: 0 0 4px;
  font-size: 11px;
  letter-spacing: 0.25em;
  text-transform: uppercase;
  color: #fffff;
  font-weight: 400;
`;

export const Counter = styled.span`
  font-size: 42px;
  font-weight: 700;
  color: #f0f0f0;
  line-height: 1;
`;

export const InputRow = styled.div`
  display: flex;
  gap: 10px;
  padding: 20px 32px;
  border-bottom: 1px solid #2a2a2a;
`;

export const TaskInput = styled.input`
  flex: 1;
  background:rgb(255, 255, 255);
  border: 1px solid #2e2e2e;
  border-radius: 3px;
  padding: 10px 14px;
  color:rgb(0, 0, 0);
  font-family: inherit;
  font-size: 13px;
  outline: none;
  transition: border-color 0.15s;

  &:focus {
    border-color: #555;
  }

  &::placeholder {
    color: #444;
  }
`;

export const AddButton = styled.button`
  background: #e8ff47;
  border: none;
  border-radius: 3px;
  padding: 10px 20px;
  font-family: inherit;
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: #0e0e0e;
  cursor: pointer;
  white-space: nowrap;
  transition: opacity 0.15s, transform 0.1s;

  &:hover {
    opacity: 0.85;
  }

  &:active {
    transform: scale(0.97);
  }
`;

export const List = styled.ul`
  list-style: none;
  margin: 0;
  padding: 0;
`;

export const Item = styled.li`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 16px 32px;
  border-bottom: 1px solid #1e1e1e;
  gap: 12px;
  transition: background 0.12s;

  &:last-child {
    border-bottom: none;
  }

  &:hover {
    background: #1a1a1a;
  }
`;

export const ItemNum = styled.span`
  font-size: 10px;
  color: #383838;
  min-width: 20px;
  user-select: none; 
`;

export const ItemText = styled.span`
  flex: 1;
  color: #c8c8c8;
  font-size: 13px;
  line-height: 1.5;
  word-break: break-word;
`;

export const DeleteButton = styled.button`
  background: none;
  border: 1px solid #2a2a2a;
  border-radius: 3px;
  padding: 5px 10px;
  color: #fffff
  font-family: inherit;
  font-size: 10px;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  cursor: pointer;
  white-space: nowrap;
  transition: border-color 0.15s, color 0.15s, background 0.15s;

  &:hover {
    border-color: #ff4747;
    color: #ff4747;
    background: rgba(255, 71, 71, 0.06);
  }
`;

export const Empty = styled.div`
  padding: 48px 32px;
  text-align: center;
  color: #333;
  font-size: 12px;
  letter-spacing: 0.12em;
  text-transform: uppercase;
`;
