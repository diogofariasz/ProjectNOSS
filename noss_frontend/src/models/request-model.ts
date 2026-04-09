type RequestType = 'CREATE_BELT' | 'EDIT_BELT'

type StatusType = 'PENDING' | 'ACCEPTED' | 'REFUSED'

interface Practitioner {
  name: string
}

interface RequestModel {
  id: number
  type: RequestType
  payload: object
  status: StatusType
  creationDate: string
  message?: string
  requester?: Practitioner
  reviewDate?: string
  reviewer?: Practitioner
}