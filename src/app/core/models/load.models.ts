export type IsoDateString = string;

export interface Category {
  id: string;
  label: string;
  color: string;
}

export interface Magistrate {
  id: string;
  firstName: string;
  lastName: string;
  isPolyvalent: boolean;
}

export interface Assignment {
  id: string;
  magistrateId: string;
  categoryId: string;
  contentieux: string;
  etp: number;
  dateStart: IsoDateString;
  dateEnd: IsoDateString;
}

export interface AverageLoadByCategory {
  categoryId: string;
  averageLoad: number;
}

export interface Period {
  start: Date;
  end: Date;
}
