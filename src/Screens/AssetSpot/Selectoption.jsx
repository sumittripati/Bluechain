import React from 'react'

const Selectoption = () => {
  return (
    <div>
       <div style={{ marginBottom: '16px' , border: "2px solid red"}}>
          <StyledAssetSelect
            defaultValue="spot"
            options={[
              { value: 'spot', label: 'Spot' },
              { value: 'perpetual', label: 'Perpetual' }
            ]}
          />
        </div>
    </div>
  )
}

export default Selectoption
