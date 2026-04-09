import Belt from '@/components/belt'
import Button from '@/components/button'
import Input from '@/components/input/input'
import LoadingSpinner from '@/components/spinner'
import StatusBadge from '@/components/status-badge'
import { createFileRoute } from '@tanstack/react-router'
import { Pen } from 'lucide-react'

export const Route = createFileRoute('/test')({
  component: RouteComponent,
})

function RouteComponent() {
  return (
    <div className="bg-black">
        
        <div>
          <Button color="primary">Primary</Button>
          <Button color="primary" size="full">
            Primary Full
          </Button>
          <Button color="primary">
            <Pen size={20} />
          </Button>
          <Button color="secondary">Secondary</Button>
          <Button color="secondary" size="full">
            Secondary Full
          </Button>
          <Button color="secondary">
            <Pen size={20} />
          </Button>
          <Input
            placeholder="Input de texto"
            type="password"
            size="full"
          />
          <Belt color="WHITE" />
          <Belt color="GRAY" />
          <Belt color="YELLOW" />
          <Belt color="ORANGE" />
          <Belt color="GREEN" />
          <Belt color="BLUE" />
          <Belt color="PURPLE" />
          <Belt color="BROWN" />
          <Belt color="BLACK" />

          {/* <StatusBadge status='VALID' />
          <StatusBadge status='INVALID'/>
          <StatusBadge status='PENDING'/> */}

          <LoadingSpinner />

          <Button color='secondary'>
            <LoadingSpinner />
          </Button>

          <LoadingSpinner size={50} />
        </div>
    </div>
  )
}
