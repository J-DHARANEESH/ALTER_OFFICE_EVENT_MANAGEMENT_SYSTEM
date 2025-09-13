interface Inventory {
  id: number;
  projectOwnerUserIds: number[];
}

interface EventPayload {
  name: string;
  type: string;
  startDate: string;
  endDate: string;
  inventories: Inventory[];
}
