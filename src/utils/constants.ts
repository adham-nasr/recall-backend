export const practiceCriterias = {
    ALL:"all",
    UNSOLVED:"unsolved",
    UNATTEMPTED:"unattempted",
    WRONG_ATTEMPT:"wrongAttempt"
} as const
export type practiceCriteria = typeof practiceCriterias[keyof typeof practiceCriterias]; 