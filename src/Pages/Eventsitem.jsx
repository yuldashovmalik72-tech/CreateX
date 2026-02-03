import React from 'react'
import EventHeader from '../Modules/Eventsitem/EventHeader'
import EventAbout from '../Modules/Eventsitem/EventAbout'
import EventsSpeaker from '../Modules/Eventsitem/EventsSpeaker'
import Eventwhom from '../Modules/Eventsitem/Eventwhom'
import NewEvents from '../Modules/Eventsitem/NewEvents'
import Eventsubcribe from '../Modules/Eventsitem/Eventsubcribe'
import LastSection from '../Modules/Eventsitem/LastSection'

export default function Eventsitem() {
  return (
    <div>
      <EventHeader/>
      <EventAbout/>
      <EventsSpeaker/>
      <Eventwhom/>
      <NewEvents/>
      <Eventsubcribe/>
      <LastSection/>
    </div>
  )
}
