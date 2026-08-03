import Button from 'components/atoms/Button'
import ButtonLink from 'components/atoms/Button/ButtonLink'
import InputGroup from 'components/molecules/FormGroup/InputGroup'
import SelectGroup from 'components/molecules/FormGroup/SelectGroup'
import TextAreaGroup from 'components/molecules/FormGroup/TextAreaGroup'
import PageSentence from 'components/molecules/PageSentence'
import PageTemplate from 'components/templates/PageTemplate'
import React from 'react'

const Quote = () => {
  return (
    <>
      <PageTemplate title='Send Quote - Collosal'>
        <section className="grid grid-cols-1 place-items-center gap-5 lg:grid-cols-2">
          <aside className="w-full sm:w-10/12 md:w-8/12 grid grid-cols-1 place-items-center gap-12 lg:w-full lg:place-items-start" data-aos="fade-down-right">
            <div className="text-center lg:text-left">
              <PageSentence
                title="Help Us Grow: Share Your Feedback & Thoughts with Sagara ROV"
                description="Kami selalu berkomitmen pada pengembangan teknis yang berkelanjutan. Masukan, saran teknis, maupun pertanyaan dari juri, praktisi, dan pengunjung sangat berharga bagi penyempurnaan wahana ROV Sagara di Kontes Kapal Indonesia."
                badge="SEND FEEDBACK"
              />
            </div>
            <div className="w-fit">
              {/* <ButtonLink
                value="Ask Us"
                href="/faq"
                color="white"
                style="light"
              /> */}
            </div>
          </aside>
          <aside className="w-full sm:w-10/12 md:w-8/12 lg:w-full lg:flex lg:justify-end" data-aos="fade-up-left">
            <div className="grid grid-cols-1 gap-7 p-6 md:p-9 bg-light rounded-md lg:w-10/12 ">
              <div className="grid grid-cols-2 gap-4">
                <InputGroup label="Name" />
                <InputGroup label="Email" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                {/* <InputGroup label="Company / Institution" /> */}
                {/* <SelectGroup
                  label="Company Size"
                  options={[
                    { label: 'Small', value: 'small' },
                    { label: 'Medium', value: 'medium' },
                    { label: 'Large', value: 'large' },
                  ]}
                /> */}
              </div>
              <TextAreaGroup label="Tell Us Your Feedback" />
              <Button value="Send Feedback" />
            </div>
          </aside>
        </section>
      </PageTemplate>
    </>
  )
}

export default Quote
